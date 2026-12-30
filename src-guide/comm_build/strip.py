import pickle,re,html,sys
W=pickle.load(open('/home/claude/work/la.pkl','rb'))
REF=r'(?:(?:I|II|III|IV|1|2|3|4)\s+)?(?:Gen|Ex|Exod|Lev|Num|Deut|Ios|Iud|Iudic|Ruth|Reg|Par|Esdr|Tob|Tb|Iudith|Esth|Iob|Ps|Prov|Eccle|Eccl|Cant|Sap|Eccli|Is|Ier|Thren|Lam|Bar|Ez|Ezech|Dan|Os|Oseae|Ioel|Am|Amos|Abd|Ion|Mich|Nah|Hab|Habac|Soph|Agg|Zac|Zach|Mal|Mach|Matth|Matt|Marc|Mc|Luc|Lc|Io|Ioan|Act|Rom|Cor|Gal|Eph|Phil|Col|Thes|Thess|Tim|Tit|Philem|Hebr|Heb|Iac|Pet|Petr|Iud|Apoc|canonica|v|c)\.?'
def strip(b):
    t=re.sub(r'<SPAN CLASS="ref">.*?</SPAN>','',b)
    # citation: "Rom. VIII, 28: <I>...</I>, et cetera." -> [Rom. VIII, 28]
    t=re.sub(r'((?:[IVX]+ )?[A-Z][a-z]+\.?(?: c\.)?\s+(?:[IVXLC]+|ult\.|\d+)[^<:]{0,24}):\s*<I>.*?</I>(?:,? et cetera)?(?:, etc\.)?',lambda m:'['+m[1].strip()+']',t,flags=re.S)
    t=re.sub(r'<I>(.*?)</I>',lambda m:'«'+m[1]+'»',t,flags=re.S)
    t=html.unescape(re.sub(r'<[^>]+>','',t));t=re.sub(r'(?:(?:Item|Et|Unde|Ibid\.|Item)?\s*\[[^\]]*\][.,;]?\s*)+',lambda m:' ['+'; '.join(re.findall(r'\[([^\]]*)\]',m[0]))+'] ',t)
    return re.sub(r'\s+',' ',t)
if __name__=='__main__':
    pat=sys.argv[1];n=0
    for f,ti,a,b in W:
        if re.match(pat,ti):
            x=strip(b);n+=len(x.split());print('##',ti,len(x.split()),'\n',x,'\n')
    print('TOTAL',n,file=sys.stderr)
