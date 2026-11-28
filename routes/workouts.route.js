import { Router } from "express";
import { deleteExercise, getWorkouts, saveWorkouts } from "../controllers/workoutes.controller.js";

const workoutsRouter=Router();

workoutsRouter.get('/',getWorkouts);

workoutsRouter.post('/',saveWorkouts);

workoutsRouter.delete('/',deleteExercise);

export default workoutsRouter;