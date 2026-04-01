package main

import (
	"fmt"
)

type Logger struct {
	outputs []func(s string)
}

func (log *Logger) Log(s string) {
	for i := 0; i < len(log.outputs); i++ {
		log.outputs[i](s)
	}
}

func LogToTerminal(s string) {
	fmt.Println("[DEBUG]\t-", s)
}
