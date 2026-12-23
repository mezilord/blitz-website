"""Stockfish evaluations for the AI Solutions game (every position, plus White's top three moves).

  pip install chess
  npm i --prefix /tmp/sf stockfish
  python3 ai-eval.py "node /tmp/sf/node_modules/stockfish/bin/stockfish-19-lite-single.js" > ../site/ai-eval.json
"""
import chess, chess.engine, json, shlex, sys
SF=shlex.split(sys.argv[1]) if len(sys.argv)>1 else ["stockfish"]
san='e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#'.split()
eng=chess.engine.SimpleEngine.popen_uci(SF)
b=chess.Board(); out={'evals':[], 'cands':{}}
def fmt(s):
    s=s.white()
    if s.is_mate(): m=s.mate(); return ('M' if m>0 else '-M')+str(abs(m)), (10 if m>0 else -10)
    c=s.score()/100; return f"{c:+.1f}", max(-10,min(10,c))
def evalpos(board):
    if board.is_checkmate(): return ('1–0', 10)
    i=eng.analyse(board, chess.engine.Limit(depth=18)); return fmt(i['score'])
out['evals'].append(evalpos(b))
for k,m in enumerate(san):
    if k%2==0:
        infos=eng.analyse(b, chess.engine.Limit(depth=16), multipv=3)
        cands=[]
        for inf in infos:
            mv=inf['pv'][0]; cands.append({'san':b.san(mv),'from':chess.square_name(mv.from_square),'to':chess.square_name(mv.to_square),'ev':fmt(inf['score'])[0]})
        mv=b.parse_san(m)
        if not any(c['san']==m for c in cands):
            bb=b.copy(); bb.push(mv); cands.append({'san':m,'from':chess.square_name(mv.from_square),'to':chess.square_name(mv.to_square),'ev':evalpos(bb)[0]})
        out['cands'][k]=cands
    b.push_san(m); out['evals'].append(evalpos(b))
eng.quit()
print(json.dumps(out))
