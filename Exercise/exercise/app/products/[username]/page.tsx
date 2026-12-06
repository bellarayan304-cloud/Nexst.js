interface productProps{
    params:{
        username :string
    } 
}
const page =  ({params}:productProps)=>{

    return(
        <h1>Welcome {params.username}</h1>
    )
}
    
export default page













