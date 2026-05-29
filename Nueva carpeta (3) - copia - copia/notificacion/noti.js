document.addEventListener('DOMContentLoaded', () => {
    
 
    const savedTheme = localStorage.getItem('theme') || 'light';
    
  
    document.documentElement.setAttribute('data-theme', savedTheme);


  
    window.addEventListener('storage', (event) => {
        if (event.key === 'theme') {
            const newTheme = event.newValue || 'light';
            document.documentElement.setAttribute('data-theme', newTheme);
        }
    });

});