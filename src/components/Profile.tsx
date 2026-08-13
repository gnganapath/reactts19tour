import { useDispatch } from "react-redux";
import { updateName } from "../store/userSlice";

function Profile() {
  const dispatch = useDispatch();

  const changeName = () => {
    dispatch(updateName("Ganapathi - FSD"));
  };

  return (
    <div>
      <h2>Profile</h2>

      <button onClick={changeName}>
        Change Name
      </button>
    </div>
  );
}

export default Profile;