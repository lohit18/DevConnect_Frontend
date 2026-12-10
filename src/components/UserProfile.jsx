
const UserProfile = ({ user }) => {
  const { firstName, lastName, photoURL, age, gender, skills } = user;

  const defaultImage =`https://api.dicebear.com/7.x/pixel-art-neutral/svg?seed=terminal-${firstName}`;

  

  return (
    <div className="card w-full max-w-sm bg-base-100 shadow-xl rounded-2xl overflow-hidden">

      <figure className="h-72 sm:h-80 overflow-hidden flex items-center justify-center">
    <img
    src={photoURL ? photoURL : defaultImage}
    alt="profile"
    className="w-full h-full object-cover object-top"
    />
    </figure>

      <div className="card-body p-6">
        <h2 className="card-title text-xl font-bold">
          {firstName} {lastName}
        </h2>

        <p className="text-gray-500 text-sm">
          {age ? `${age} years old` : ""} {gender || ""}
        </p>

        <p className="flex flex-wrap gap-2 mt-4">
           {skills}
        </p>
      </div>
    </div>
  );
};
export default UserProfile;

