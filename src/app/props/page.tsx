                                           
                                           
                                           
                                           //  PROPS



"use client"

import React , { Component } from "react";

interface componentsprops {

    text: string;    // yaha variable kuch bhi ho sakta h  
}


class childcomponents extends Component <componentsprops>{

   render() {
     
     return(

         <p>{this.props.text}</p>
     )

   }

}



class Parentcomponents extends Component{

  render() {
    
    return(

        <h1 className="text-7xl font-bold text-center text-blue-700 ">i am the parent components yes i know bharwa tu bht harami he mughy maloom he lekin yaha may pigal gaya h</h1>
    )

  }

}

export default Parentcomponents;
