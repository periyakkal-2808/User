import {React,useState} from "react";
function Error(data){
    const [value,setValue]=useState(
        {name:"",email:"",number:""})
    const [error,setError]=useState(
        {name:"",email:"",number:""})
  
        function change(e){
            setValue(
                {
                    ...value,
                [e.target.name]:e.target.value
                }
            )

        }
    function handleSubmit(e){
        e.preventDefault();
        if(value.name==""){
            setError(
                {
                ...error,
                nameError:"Field is required"
                }
            )
            
        }
        else if(value.name.length<3){
             setError({
                ...error,
                nameError:"less than 3 letters"
             })
        }
    }
    return(<>
    <form onSubmit={handleSubmit}>
        name<input type="text" placeholder="name" name="name" onChange={change} /><br/>
        <span style={{color:'red'}}>{error.nameError}</span><br/>
        email<input type="email" name="email"/><br/>
        number<input type="number" name="number"/><br/>
        <button type="submit">Submit </button>
    </form>
    </>
    )
}
export default Error
