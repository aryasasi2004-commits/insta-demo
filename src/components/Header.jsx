import Button from 'react-bootstrap/Button';
import { IoMdMenu } from "react-icons/io";

export default function Header() {
    return (
        <>
        <div className="Logo">
        <Button variant="warning">Warning</Button>
        <div>
        <span className='fs-2 fw-bold'>+</span>
        <span><IoMdMenu /></span>
        </div>
        </div>
        <div className="profile-section">
        <p>Profile details</p>
        <div className="follow-section">
        <p>No of Post</p>
        <p>Followers</p>
        <p>Following</p>
        </div>
        </div>
        <div className="button-group">
        <button>Share Profile</button>
        <button>Edit Profile</button>
        </div>
        </>
  );
}