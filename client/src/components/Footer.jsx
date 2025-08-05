import React from 'react';

function Footer() {
    return (
        <footer className="bg-base-200 text-center text-sm py-4 mt-8">
            <p>© {new Date().getFullYear()} Aminul Islam. All rights reserved.</p>
        </footer>
    );
}

export default Footer;
