        function playGame(url) {
            document.getElementById('gameframe').src = url;
            document.getElementById('fullscreen').style.display = 'flex';
            const fs = document.getElementById('fullscreen');
            if (fs.requestFullscreen) {
                fs.requestFullscreen();
            } else if (fs.mozRequestFullScreen) {
                fs.mozRequestFullScreen();
            } else if (fs.webkitRequestFullscreen) {
                fs.webkitRequestFullscreen();
            } else if (fs.msRequestFullscreen) {
                fs.msRequestFullscreen();
            }
        }

        function closeGame() {
            document.getElementById('fullscreen').style.display = 'none';
            document.getElementById('gameframe').src = '';
            if (document.exitFullscreen) {
                document.exitFullscreen();
            } else if (document.mozCancelFullScreen) {
                document.mozCancelFullScreen();
            } else if (document.webkitExitFullscreen) {
                document.webkitExitFullscreen();
            } else if (document.msExitFullscreen) {
                document.msExitFullscreen();
            }
        }

        // Snowflakes
        function createSnowflake() {
            const snowflake = document.createElement('div');
            snowflake.classList.add('snowflake');
            snowflake.style.left = Math.random() * 100 + 'vw';
            snowflake.style.animationDuration = Math.random() * 4 + 3 + 's';
            snowflake.style.width = Math.random() * 6 + 4 + 'px';
            snowflake.style.height = snowflake.style.width;
            document.body.appendChild(snowflake);
            setTimeout(() => snowflake.remove(), 7000);
        }

        setInterval(createSnowflake, 150);