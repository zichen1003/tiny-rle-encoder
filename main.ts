f=require('fs'),d=f.readdirSync('/input')[0],s=f.readFileSync('/input/'+d,'utf8').replace(/^.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]),f.writeFileSync('/output/'+d.slice(0,-2)+'out',s)
