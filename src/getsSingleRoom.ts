import express from "express";
import type { Request, Response } from "express";
const router = express.Router();
const routerRoot = "/pokemons";
import * as model from "./bookaroom.js";

export { router, routerRoot };

// /**
//  * Controller function that handles adding pokemon to the mongodb.
//  * @param request to url
//  * @param response to url
//  */
// async function handleGetSinglePokemon(
//   request: Request,
//   response: Response,
// ): Promise<void> {
//   const output: model.room = await model.getSinglePokemon(
//     request.params.name as string,
//   );
//   response.send(
//     `Room chosen with name: ${output.roomName} and type: ${output.maxCapacity} `,
//   );
// }


