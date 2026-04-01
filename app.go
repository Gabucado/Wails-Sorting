package main

import (
	"context"
)

// App struct
type App struct {
	ctx    context.Context
	state  State
	logger Logger
}

// NewApp creates a new App application struct
func NewApp() *App {
	return &App{
		logger: Logger{
			outputs: []func(s string){LogToTerminal},
		},
	}
}

// startup is called when the app starts. The context is saved
// so we can call the runtime methods
func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
}
