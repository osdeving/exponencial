// O comprimento das cadeias é parte do dado. "03" e "3" dão períodos distintos.
export function recurring(whole:string,prefix:string,period:string){
  if(!/^\d{1,24}$/.test(whole)||!/^\d{0,24}$/.test(prefix)||!/^\d{1,32}$/.test(period))return null;
  const base=10n**BigInt(prefix.length);
  const shift=base*10n**BigInt(period.length);
  const left=BigInt(whole+prefix),right=BigInt(whole+prefix+period);
  const numerator=right-left, denominator=shift-base;
  let a=numerator,b=denominator;
  while(b)[a,b]=[b,a%b];
  const n=numerator/a,d=denominator/a;
  let remainder=n%d;
  const visited=new Map<bigint,number>();
  const rows:{value:string;digit:string;rest:string}[]=[];
  while(remainder!==0n&&!visited.has(remainder)){
    visited.set(remainder,rows.length);
    const value=remainder*10n;
    remainder=value%d;
    rows.push({value:String(value),digit:String(value/d),rest:String(remainder)});
  }
  const repeat=visited.get(remainder);
  const decimals=rows.map(t=>t.digit).join('');
  return {small:String(base),large:String(shift),left:String(left),right:String(right),numerator:String(numerator),
    denominator:String(denominator),gcd:String(a),n:String(n),d:String(d),fraction:d===1n?String(n):n+'/'+d,rows,repeat,
    quotient:String(n/d),prefix:decimals.slice(0,repeat),period:repeat===undefined?'':decimals.slice(repeat)};
}
