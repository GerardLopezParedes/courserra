import { Enrollment } from '../models/index.js';
import { BaseController } from './base.controller.js';

const base = new BaseController(Enrollment);

export const getItems = base.getItems;
export const getItem = base.getItem;
export const createItem = base.createItem;
export const updateItem = base.updateItem;
export const deleteItem = base.deleteItem;