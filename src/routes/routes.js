import RoutesOpen from "./routeOpen.js";
import RoutesPrivate from "./routesPrivate.js";
import { useContext } from "react";
import { AuthContext } from "../contexts/auth.js";

function Routes(){
    const {user} = useContext(AuthContext);

    return user.id_usuario ? <RoutesPrivate/> : <RoutesOpen/>
}



export default Routes