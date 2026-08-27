const animals =  new Set(['cat','dog','cow','donkey'])
animals.add('tigar')// this is used to ad an element int the Set
animals.add('dog')// this is something that is special about Sets they cannot two or more same element 'simply means elements cannot be repeated',
animals.delete('donkey') // this delete donkey from the set ,
 //animals.clear()// i commented this out because i don't wanna clear everthing yet , but this simply clear eveything from the set
console.log([...animals],animals.has('cheater'),animals.has('cat'))// so as you can see from our logging we have "has()" this is used to check that the value exists in the set
