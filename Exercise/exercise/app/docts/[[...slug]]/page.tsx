import React from "react";

interface productSlug{
    params:{
        slug:string[]
    }
}

const pageslug =({params}:productSlug)=>{
    return(

        <h1>pageslug {params.slug.join('/')}</h1>
    )
}

export default pageslug