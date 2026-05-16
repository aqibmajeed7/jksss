document.addEventListener("DOMContentLoaded", () => {
    
    // LOGIN PAGE LOGIC
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault(); // Prevent actual form submission
            const userName = document.getElementById("userName").value;
            
            if (userName && userName.trim() !== "") {
                // Save name to localStorage
                localStorage.setItem("jksss_student_name", userName.trim());
                // Redirect to dashboard
                window.location.href = "dashboard.html";
            }
        });
    }

    // DASHBOARD PAGE LOGIC
    const welcomeMessage = document.getElementById("welcomeMessage");
    const logoutBtn = document.getElementById("logoutBtn");
    
    if (welcomeMessage) {
        // Retrieve name from localStorage
        const savedName = localStorage.getItem("jksss_student_name");
        
        if (savedName) {
            welcomeMessage.textContent = "Welcome, " + savedName;
        } else {
            // If no name is found, redirect back to login
            window.location.href = "login.html";
        }
    }
    
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            // Clear name and redirect to home
            localStorage.removeItem("jksss_student_name");
            window.location.href = "index.html";
        });
    }

});
