const colors = {
    grey: (opacity = 1) => `rgba(120, 135, 165, ${opacity})`, 
    green: (opacity = 1) => `rgba(46, 204, 113, ${opacity})`,
    white: (opacity = 1) => `rgba(250, 250, 250, ${opacity})`,
    black: (opacity = 1) => `rgba(15, 15, 15, ${opacity})`,
    darkModeBlack: (opacity = 1) => `rgba(20, 20, 25, ${opacity})`,
    darkModeGreen: (opacity = 1) => `rgba(102, 255, 178, ${opacity})`,
}

export default colors