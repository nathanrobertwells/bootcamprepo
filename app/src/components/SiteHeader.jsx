import img from '../assets/DN_logo_full_lockup_RGB_outline-1-e1642598315862.png'

function SiteHeader() {
    return (

        <header className="site-header">
        <div className="logo">
            <img src={img} alt="Directors Notes Logo"></img>
        </div>
        </header>

    );
}

export default SiteHeader;