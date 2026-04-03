package main

/*
*  Controller
**************************
 */

func (a *App) Sort(sortName AlgorithmName) {
	switch sortName {
	case AlgorithmNameBubbleSort:
		a.bubbleSort()
	default:
		a.logger.Log("Sort: unknown algorithm: " + string(sortName))
	}
}

type AlgorithmName string

/*
*  Algorithms
**************************
 */

const AlgorithmNameBubbleSort AlgorithmName = "bubbleSort"

func (a *App) bubbleSort() {
	for i := len(a.state.List); i > 0; i-- {
		for j := 1; j < i; j++ {
			if !a.CompareElements(j-1, j) {
				a.SwapElements(j-1, j)
			}
		}
	}
}
