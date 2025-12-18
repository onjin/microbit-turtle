input.onButtonPressed(Button.A, function () {
    music.play(music.createSoundExpression(WaveShape.Square, 400, 600, 255, 0, 100, SoundExpressionEffect.Warble, InterpolationCurve.Linear), music.PlaybackMode.UntilDone)
    turtle.forward(1)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    info()
})
input.onButtonPressed(Button.AB, function () {
    if (rysuj == 0) {
        down()
    } else {
        chodz()
    }
})
function info () {
    for (let index = 0; index < kierunek + 1; index++) {
        music.play(music.createSoundExpression(WaveShape.Sine, 200, 600, 255, 0, 150, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.UntilDone)
    }
}
input.onButtonPressed(Button.B, function () {
    turtle.turnRight()
    kierunek += 1
    if (kierunek > 3) {
        kierunek = 0
    }
    info()
})
function down () {
    turtle.pen(TurtlePenMode.Down)
    rysuj = 1
    turtle.setBrightness(255)
}
function chodz () {
    turtle.pen(TurtlePenMode.Up)
    rysuj = 0
}
let rysuj = 0
let kierunek = 0
chodz()
kierunek = 0
