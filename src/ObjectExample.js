import React from 'react';
const ObjectExample=()=>{
    const student=[{
        id:1,
        name:"Arun",
        age:21,
        department:"MCA",
        marks:100
    },{id:2,
        name:"Anu",
        age:19,
        department:"cse",
        marks:99}]
    
    const numbers=[1,2,3,4,5,6];
    const names=["perry","sakthi","anu","satya"]
    const spliceresult=names.splice(1,2,"vijaya")
    console.log(">>>>>>",spliceresult)
    //const filtered=numbers.filter(
        //function(x){
            //return x>2
        //}
    //)
    //console.log(filtered)
    //console.log(names.slice(0,2))
    console.log(names)
    //console.log(numbers.pop(),numbers)
    //console.log(numbers.push(7),numbers)
    //console.log(numbers.shift(),numbers)
     //console.log(numbers.unshift(0),numbers)
    const datamark=student.filter((i)=>i.marks>95)
    console.log(datamark)
    return(
        <>
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Marks</th>
                </tr>
            </thead>
            <tbody>
                {}
                <tr>
                    <td>lokesh</td>
                    <td>20</td>
                    <td>98</td>
                </tr>
                <tr>
                    <td>Anu</td>
                    <td>20</td>
                    <td>99</td>
                </tr>

            </tbody>
        </table>
        {datamark.map((i)=>{
            return(
                <>
                {i.name}
                </>

            )
        })}
        </>
    
    )
}
export default ObjectExample;