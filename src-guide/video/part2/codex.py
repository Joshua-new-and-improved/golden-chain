from kit import *
exec("\n".join(l for l in open('sc2_old.py').read().split('\n') if l.startswith('VUL=')))
_s=open('sc2_old.py').read();_a=_s.index('def layout(');_b=_s.index('def rotM(');exec(_s[_a:_b])

VUL=VUL.upper().replace('U','V')
import props as _p
def glyphs(t,f='Corm600',size=1.,**k):return _p.glyphs(t,'Corm600',size*.70,**k)
_s2=_s[_a:_b].replace('    from props import glyphs\n','')
exec(_s2)
