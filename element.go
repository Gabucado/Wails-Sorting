package main

import (
	"math/rand"
)

type Element struct {
	Value int
}

func (a *App) CreateListOfElements(length int) {
	list := make([]Element, length)
	for i := range length {
		list[i].Value = i
	}
	a.state.List = list
	a.state.IsSorted = true
	a.state.Steps = make([]Step, 0)
}

func (a *App) SwapElements(i, j int) {
	a.registerSwap(i, j)
	a._swapElements(i, j)
}

func (a *App) _swapElements(i, j int) {
	var list = a.state.List
	list[i], list[j] = list[j], list[i]
}

func (a *App) CompareElements(i, j int) bool {
	a.registerCompare(i, j)
	return a._compareElements(i, j)
}

func (a *App) _compareElements(i, j int) bool {
	return a.state.List[i].Value <= a.state.List[j].Value
}

func (a *App) ShuffleValues() {
	var list = a.state.List
	for step := range len(list) {
		i := step
		j := rand.Intn(len(list))
		a.SwapElements(i, j)
	}
}
