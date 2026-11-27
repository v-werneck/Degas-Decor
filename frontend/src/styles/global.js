import { createGlobalStyle } from 'styled-components'

export default createGlobalStyle`
*{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

@font-face {
    font-family: "Helvetica";
    src: url("../assets/fonts/Helvetica.woff") format("woff");
    font-weight: 400;
    font-style: normal;
    font-display: swap;
}

html {
    scrollbar-width: thin;
    scrollbar-color: #2c43a7 #ffffff;
}


::-webkit-scrollbar {
    width: 8px;
}

::-webkit-scrollbar-track {
    background: #ffffff;
}

::-webkit-scrollbar-thumb {
    background: ${({ theme })=> theme.COLORS.GRAY_100};
    border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
    background: #002248;
}

body{
    background-color: ${({ theme })=> theme.COLORS.WHITE};
    color: ${({ theme })=> theme.COLORS.BLUE};
    -webkit-font-smoothing: antialiased;
}

body, input, button, textarea{
    font-size: 16px;
    outline: none;
}

a {
    text-decoration: none;
}

button, a{
    cursor: pointer;
    transition: filter 0.2s;

}

button:hover, a:hover{
    filter: brightness(0.9);
    
}
::-webkit-scrollbar {
    width: 8px;
  }

    /* Track */
    ::-webkit-scrollbar-track {
    border-radius: 8px;
    }
    
    /* Handle */
    ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.COLORS.BLUE};
    border-radius: 10px;
    }

    html,
body,
button,
input,
textarea,
select {
    font-family: "Helvetica", Arial, sans-serif;
}

html,
body {
    width: 100%;
    max-width: 100%;
    overflow-x: hidden;
}

`