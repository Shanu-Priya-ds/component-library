import type { UserProfileCardProps } from "../../types";

/**
 * UserProfileCard — displays a user's avatar, name, and optional details.
 *
 * @example
 * // Minimal usage
 * <UserProfileCard user={user} />
 *
 * // Full usage with all optional props
 * <UserProfileCard
 *   user={user}
 *   showEmail={true}
 *   showRole={true}
 *   onEdit={(userId) => console.log('Editing', userId)}
 * >
 *   <p className="text-sm text-gray-500">Last login: 2 hours ago</p>
 * </UserProfileCard>
 *
 * Note: omitting onEdit still renders the button, but clicking it does nothing.
 */
function UserProfileCard({ user, showEmail, showRole, onEdit, children }: UserProfileCardProps) {
  console.log(onEdit);
  return (<div className="box-border px-4  max-w-sm bg-white rounded-lg shadow-md overflow-hidden self-start">
    <div className="flex">
      <img className="size-10 rounded-full" src={user.avatarUrl} alt="" />
      <div className="ml-3 ">
        <p className="text-sm font-medium text-gray-900">{user.name}</p>
        {showEmail ? <p className="text-sm text-gray-500">{user.email}</p> : <p />}
        {showRole ? <p className="text-sm text-gray-500">{user.role}</p> : <p />}
      </div>
    </div>
    <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-500" type="button"
      onClick={() => { onEdit && onEdit!=undefined ? onEdit(user.id) : null }}>Edit Profile</button>
    <div className="ml-3 mb-3 mt-3 "> {children ? children : ""}</div>
  </div>);
}

export default UserProfileCard;