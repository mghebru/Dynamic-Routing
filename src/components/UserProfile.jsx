import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

export default function UserProfile() {

    // Step 3: Consume the context
    const { currentUser } = AuthContext()

    return (
        <div>
            {currentUser ?
                <p>
                    Welcome {currentUser.name}!
                </p>
                :
                <p>
                    Please login
                </p>
            }
        </div>
    )
}
