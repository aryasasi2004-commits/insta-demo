import{Link,useNavigate}from  "react-router-dom";

export default function MyPosts ({Post}) {
    const navigate= useNavigate();
    return (
        <>
       {Post.map((item) =>(
        <p key={item.id}
        onClick={()=> navigate("/single-page",{state:item})}
        >
            {item.title}
        </p>
       ))}
        </>
    );
}