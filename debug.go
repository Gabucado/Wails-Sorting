package main

import "fmt"

func (a *App) DebugState() State {
	fmt.Println(a.state)
	return a.state
}
