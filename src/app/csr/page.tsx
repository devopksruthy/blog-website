'use client'

import axios from "axios";
import { useEffect, useState } from "react"
import async from '../contact/page';
import { getPosts } from "@/lib/csr_api";

export default async function CSRPage() {
    const [post, setPost] = useState([]);


    const api_url= process.env.NEXT_PUBLIC_JSON_URL;
    useEffect(()=>{
    posts()
    },[])


    async function posts() {
       const res = await  getPosts();
      console.log('csr res',res)
    }

   
    return(
        <div>CSR PAGE</div>
    )
}