<?php
/**
 * Blitz Creative — read-only MCP server (Streamable HTTP, stateless JSON responses).
 * Endpoint: https://blitz-creative.com/mcp/
 * Data source: ../agent/site.json (generated with the website). No writes, no auth, no state.
 */
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version');
header('Cache-Control: no-store');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') { http_response_code(204); exit; }
if ($method !== 'POST') {
  http_response_code(405);
  header('Allow: POST, OPTIONS');
  header('Content-Type: application/json');
  echo json_encode(['error' => 'This MCP endpoint accepts JSON-RPC over HTTP POST. See /.well-known/mcp/server-card.json']);
  exit;
}

$site  = json_decode(@file_get_contents(__DIR__ . '/../agent/site.json'), true) ?: [];
// decoded as objects, so an empty "properties": {} stays {} (an array would be an invalid schema)
$tools = json_decode(@file_get_contents(__DIR__ . '/../agent/tools.json')) ?: [];
foreach ($tools as $t) $t->annotations = ['readOnlyHint' => true, 'openWorldHint' => false];

$SUPPORTED = ['2025-06-18', '2025-03-26', '2024-11-05'];

function text_result($data) {
  return ['content' => [['type' => 'text', 'text' => json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)]], 'structuredContent' => $data, 'isError' => false];
}
function tool_error($msg) { return ['content' => [['type' => 'text', 'text' => $msg]], 'isError' => true]; }

function call_tool($name, $args, $site) {
  $args = is_array($args) ? array_filter($args, 'is_string') : [];   // every tool argument is a string
  $services = $site['services'] ?? [];
  $cases = $site['caseStudies'] ?? [];
  switch ($name) {
    case 'list_services':
      return text_result(['services' => array_map(fn($s) => [
        'slug' => $s['slug'], 'name' => $s['name'], 'summary' => $s['summary'],
        'price' => $s['price'], 'timeline' => $s['timeline'], 'url' => $s['url']], $services)]);
    case 'get_service':
      foreach ($services as $s) if ($s['slug'] === ($args['slug'] ?? '')) return text_result($s);
      return tool_error('Unknown service slug. Valid: ' . implode(', ', array_column($services, 'slug')));
    case 'list_case_studies':
      $q = strtolower(trim($args['service'] ?? ''));
      $list = array_values(array_filter($cases, fn($c) => $q === '' || str_contains(strtolower(implode(' ', $c['services'])), $q)));
      return text_result(['caseStudies' => array_map(fn($c) => [
        'slug' => $c['slug'], 'title' => $c['title'], 'client' => $c['client'], 'year' => $c['year'],
        'services' => $c['services'], 'summary' => $c['summary'], 'url' => $c['url']], $list)]);
    case 'get_case_study':
      foreach ($cases as $c) if ($c['slug'] === ($args['slug'] ?? '')) return text_result($c);
      return tool_error('Unknown case study slug. Valid: ' . implode(', ', array_column($cases, 'slug')));
    case 'get_contact':
      return text_result(['name' => $site['name'] ?? 'Blitz Creative', 'email' => $site['email'] ?? '', 'bookCall' => $site['booking'] ?? '',
        'responseTime' => $site['responseTime'] ?? '', 'locations' => $site['locations'] ?? [], 'website' => $site['url'] ?? '', 'profiles' => $site['sameAs'] ?? []]);
  }
  return null;
}

function handle($msg, $site, $tools, $SUPPORTED) {
  if (!is_array($msg) || !is_string($msg['method'] ?? null)) return ['jsonrpc' => '2.0', 'id' => null, 'error' => ['code' => -32600, 'message' => 'Invalid Request']];
  $id = $msg['id'] ?? null;
  $m = $msg['method'] ?? '';
  $isNotification = !array_key_exists('id', $msg);
  $ok = fn($result) => ['jsonrpc' => '2.0', 'id' => $id, 'result' => $result];
  $err = fn($code, $text) => ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $text]];

  if ($isNotification) return null; // notifications/initialized etc.
  switch ($m) {
    case 'initialize':
      $v = $msg['params']['protocolVersion'] ?? $SUPPORTED[0];
      return $ok([
        'protocolVersion' => in_array($v, $SUPPORTED, true) ? $v : $SUPPORTED[0],
        'capabilities' => ['tools' => ['listChanged' => false]],
        'serverInfo' => ['name' => 'blitz-creative', 'title' => 'Blitz Creative', 'version' => '1.0.0'],
        'instructions' => 'Read-only information about Blitz Creative (design + development studio): services, pricing, case studies, contact and booking. To start a project, share the booking link from get_contact.',
      ]);
    case 'ping': return $ok(new stdClass());
    case 'tools/list': return $ok(['tools' => $tools]);
    case 'tools/call':
      $r = is_string($msg['params']['name'] ?? null) ? call_tool($msg['params']['name'], $msg['params']['arguments'] ?? [], $site) : null;
      return $r === null ? $err(-32602, 'Unknown tool') : $ok($r);
    case 'resources/list': return $ok(['resources' => []]);
    case 'prompts/list': return $ok(['prompts' => []]);
  }
  return $err(-32601, 'Method not found');
}

$body = json_decode(file_get_contents('php://input'), true);
header('Content-Type: application/json');
if (!is_array($body)) { http_response_code(400); echo json_encode(['jsonrpc' => '2.0', 'id' => null, 'error' => ['code' => -32700, 'message' => 'Parse error']]); exit; }

$batch = array_is_list($body) ? $body : [$body];
$out = [];
foreach ($batch as $msg) { $r = handle($msg, $site, $tools, $SUPPORTED); if ($r !== null) $out[] = $r; }
if (!$out) { http_response_code(202); exit; }
echo json_encode(array_is_list($body) ? $out : $out[0], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
