import {useParams,useLocation} from "react-router-dom";


export default function Singlepage(){
    const location = useLocation();
    const posts= location.state;
    return(
        <>
        <p>{posts.id}</p>
        <p>{posts.userId}</p>
        <p>{posts.title}</p>
        <p>{posts.body}</p>
        </>
    )


}