class Rover {
  constructor(x, y, orientation) {
    this.x = Number(x);
    this.y = Number(y);
    this.currentOrientation = orientation;
    this.orientationEnum = ['N', 'W', 'S', 'E'];
    this.widthLimit;
    this.heightLimit;
  }

  setWidthLimit(limit) {
    this.widthLimit = Number(limit)
  }

  setHeightLimit(limit) {
    this.heightLimit = Number(limit);
  }

  rotate(direction) {
    let currentIndex = this.orientationEnum.indexOf(this.currentOrientation);
    if (direction == "R") {
        if (currentIndex == 0) {
            this.currentOrientation = this.orientationEnum[3];
        } else {
            this.currentOrientation = this.orientationEnum[currentIndex - 1];
        }
    } else if (direction == "L") {
        if (currentIndex == 3) {
            this.currentOrientation = this.orientationEnum[0];
        } else {
            this.currentOrientation = this.orientationEnum[currentIndex + 1];
        }
    }
  }

  move() {
    switch (this.currentOrientation) {
      case 'N':
        if (this.y < this.heightLimit) this.y++;
        break;
      case 'S':
        if (this.y > 0) this.y--;
        break;
      case 'E':
        if (this.x < this.widthLimit) this.x++;
        break;
      case 'W':
        if (this.x > 0) this.x--;
        break;
    }
  }

  executeCommands(commands) {
    for (const command of commands) {
      if (command === 'L') {
        this.rotate("L");
      } else if (command === 'R') {
        this.rotate("R");
      } else if (command === 'M') {
        this.move();
      }
    }
  }
}

function processMarsRovers(input) {
  const lines = input.split('\n');
  const limits = lines[0].split(' ')
  const heightLimit = limits[0]
  const widthLimit = limits[1]
  
  const results = [];
  
  for (let i = 1; i < lines.length; i += 2) {
    const positionLine = lines[i];
    const commandsLine = lines[i + 1];
    
    const position = positionLine.split(' ');
    const rover = new Rover(position[0], position[1], position[2]);
    rover.setHeightLimit(heightLimit);
    rover.setWidthLimit(widthLimit);
    
    rover.executeCommands(commandsLine);
    results.push(`${rover.x} ${rover.y} ${rover.currentOrientation}`);
  }
  
  console.log(results);
}

const input = `5 5
1 2 N
LMLMLMLMM
3 3 E
MMRMMRMRRM`;

processMarsRovers(input);


