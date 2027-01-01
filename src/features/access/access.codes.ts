/**
 * Permission codes of the access screens, as GET /access/permissions lists them in the group "Access".
 * The API derives a code from the endpoint, so these are the only place the app spells them out.
 */
export const ACCESS_CODES = {
    viewPermissions: "Access.Permissioncatalog.Read",
    viewRoles: "Access.Role.Read",
    viewEndpoints: "Access.Endpoint.Read",
    createRole: "Access.Createrole.Create",
    updateRole: "Access.Updaterole.Update",
    copyRole: "Access.Copyrole.Create",
    deleteRole: "Access.Deleterole.Delete",
    addRoleUsers: "Access.Addroleuser.Create",
    removeRoleUser: "Access.Removeroleuser.Delete",
    viewUsers: "Access.User.Read",
    viewUser: "Access.Userdetail.Read",
    createUser: "Access.Createuser.Create",
    updateUser: "Access.Updateuser.Update",
    setUserRoles: "Access.Setuserrole.Update",
    setUserPermissions: "Access.Setuserpermission.Update",
    resetPassword: "Access.Resetpassword.Create",
    deleteUser: "Access.Deleteuser.Delete",
} as const;
