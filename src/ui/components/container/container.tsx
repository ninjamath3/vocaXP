import clsx from "clsx";
import React from "react"

interface Props {

    children:React.ReactNode,
    className?:string,
    isFlex?:boolean,
    isWeightFull?:boolean,
    style?:React.CSSProperties,
    onClick?:()=>void,

}

export const Container=({children, className,isFlex=false,isWeightFull=true,style,onClick} :Props)=>{
    let flexStyle:string="";
    let weightStyle:string="";
    if (isFlex==true){
        flexStyle="flex";
    }

    
    if (isWeightFull==true){
        weightStyle="w-full";
    }

    return (

        <div className={clsx(flexStyle , weightStyle,"max-w-10xl lg:px-4",className)} style={style}  onClick={onClick}> {children} </div>
    );
}