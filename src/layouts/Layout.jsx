import { AppHeader } from "../components/AppHeader"

function Layout ({ children }) {
    return (
        <div>
            <AppHeader/>
            <main className="w-full min-h-svh">
                {children}
            </main>
        </div>
    )
}

export default Layout

