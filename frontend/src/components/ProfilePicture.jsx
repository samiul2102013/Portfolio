import profileImg from '../assets/profilePic.jpg'

function ProfilePicture() {
  return (
    <div className="profile-picture">
      {/* 
        To add your actual profile picture:
        1. Add your image file to src/assets/ (e.g., profile.jpg)
        2. Import it: import profileImg from '../assets/profile.jpg'
        3. Replace the "SH" text with: <img src={profileImg} alt="Samiul Hasan" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
      */}
      <img src={profileImg} alt="Samiul Hasan" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
      {/* SH */}
    </div>
  )
}

export default ProfilePicture 