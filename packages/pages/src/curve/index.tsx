import React, { lazy } from 'react';
const BmiCanvas = lazy(() => import('./components-refactor/BmiCanvas'))
const FetusCanvas = lazy(() => import('./components-refactor/FetusCanvas'))
const FetusCanvasNICHD = lazy(() => import('./components-refactor/FetusCanvasNICHD'))
const Pregnogram = lazy(() => import('./components-refactor/Pregnogram'))
import { curve_api } from './components-refactor/api'
// const BmiCanvas = lazy(() => import('./components/BmiCanvas'))
// const FetusCanvas = lazy(() => import('./components/FetusCanvas'))
// const FetusCanvasNICHD = lazy(() => import('./components/FetusCanvasNICHD'))
// const Pregnogram = lazy(() => import('./components/Pregnogram'))
// import { curve_api } from './components/api'
export {
    BmiCanvas,
    FetusCanvas,
    FetusCanvasNICHD,
    Pregnogram,
    curve_api
}