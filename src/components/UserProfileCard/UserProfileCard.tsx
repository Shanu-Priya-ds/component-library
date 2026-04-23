// types/index.ts
export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatarUrl?: string;
}
 
export interface UserProfileCardProps {
  user: User;
  showEmail?: boolean;
  showRole?: boolean;
  onEdit?: (userId: string) => void;
  children?: React.ReactNode;
}

function UserProfileCard({user, showEmail, showRole, onEdit,children}:UserProfileCardProps){
  console.log(onEdit);
  return(<>
  <img className="size-10 rounded-full" src={user.avatarUrl} alt="" />
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-900">{user.name}</p>
           {showEmail? <p className="text-sm text-gray-500">{user.email}</p>:<p/> }
           {showRole ? <p>{user.role}</p>:<p/>}
          </div>
          <button type="button" onClick={()=>{onEdit ?onEdit(user.id):undefined}}>Edit</button>
          {children?children:""}
          </>);
}

export default UserProfileCard;