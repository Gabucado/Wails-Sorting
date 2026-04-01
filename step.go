package main

type OperationEnum int

type Step struct {
	Lcell     StepStamp
	Rcell     StepStamp
	Operation OperationEnum
}

const (
	Swap OperationEnum = iota
	Compare
)

type StepStamp struct {
	Index int
}

func (a *App) registerSwap(i, j int) {
	a.insertOperation(i, j, Swap)
}

func (a *App) registerCompare(i, j int) {
	a.insertOperation(i, j, Compare)
}

func (a *App) insertOperation(i, j int, operation OperationEnum) {
	a.state.Steps = append(a.state.Steps,
		Step{
			Lcell:     StepStamp{Index: i},
			Rcell:     StepStamp{Index: j},
			Operation: operation,
		},
	)
}
