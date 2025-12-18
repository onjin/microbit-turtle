def on_button_pressed_a():
    turtle.forward(1)
input.on_button_pressed(Button.A, on_button_pressed_a)

def on_button_pressed_ab():
    if rysuj == 0:
        down()
    else:
        chodz()
input.on_button_pressed(Button.AB, on_button_pressed_ab)

def on_button_pressed_b():
    turtle.turn_right()
input.on_button_pressed(Button.B, on_button_pressed_b)

def down():
    global rysuj
    turtle.pen(TurtlePenMode.DOWN)
    rysuj = 1
    turtle.set_brightness(255)

def on_gesture_shake():
    wyczysc()
input.on_gesture(Gesture.SHAKE, on_gesture_shake)

def chodz():
    global rysuj
    turtle.pen(TurtlePenMode.UP)
    rysuj = 0
def wyczysc():
    for x in range(5):
        for y in range(5):
            led.unplot(x, y)
    turtle.home()
rysuj = 0
chodz()