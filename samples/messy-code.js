const   a=10
let obj = {foo:1,bar:2,baz:3}

function   subtract(x,y){
return x-y
}

const values=[10,20,30,40]
const bigs = values.filter(function(v){return v>15})

const shout=(msg)=>{
      console.log( msg.toUpperCase() )
}

class Widget{
  constructor(id,label){
        this.id=id
    this.label = label
  }
  render(){
  return `<${this.id}>${this.label}</${this.id}>`
  }
}

module.exports={subtract,shout,Widget,bigs}


