import { useEffect, useState } from "react";
import MyPosts from "./MyPosts";
import axios from "axios";

// const Post = ["Post1","Post2","Post3","Post4","Post5","Post6","Post7","Post8","Post9"];
// const reels = ["reel1","reel2","reel3","reel4","reel5","reel6","reel7","reel8","reel9"];
// const tags = ["tag1","tag2","tag3","tag4","tag5","tag6","tag7","tag8","tag9"];

export default function Posts() {
    const [active,setActive] =useState("Post");
    const[Posts,setPosts]= useState([]);
    const[Filtered,setFiltered]=useState([]);
    
    const fetchData =async ()=> {
        const res =await axios.get("http://jsonplaceholder.typicode.com/posts");
        console.log(res.data);
        setPosts(res.data);
        setFiltered(Posts);
    };
    useEffect(()=> {
        fetchData();

    },[]);

    return(
        <>
        <div className="tab-nav">
        
            <button
             onClick={()=>setFiltered(Posts.filter((item)=>item.userId===1))}>
                Post
                </button>

            <button
             onClick={()=>setFiltered(Posts.filter((item)=>item.userId===2))}>
                reels
                </button>
            <button 
            onClick={()=>setFiltered(Posts.filter((item)=>item.userId===3))}>
                Tagged
                </button>
        </div>
        <div>
            {active==="Post"&& <MyPosts Post={Filtered}/>}</div>
        </>
    );
}
