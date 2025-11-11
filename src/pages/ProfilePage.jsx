import Header from "../components/Header";
import Posts from "../components/Posts";
import Navbar from "../components/Navbar";
export default function ProfilePage() {
    return (
        <>
        <div className="page">
        <Header/>
        <Posts/>
        <Navbar/>
        </div>
        </>

    );
}