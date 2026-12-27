/*
 * Public API Surface of tool-dynamic-form-ang15
 */

// 1. Главный компонент и модуль (уже есть)
export * from './lib/material/tool-dynamic-form-ang15.component';
export * from './lib/ng-zorro/tool-dynamic-form-ngz.component';
export * from './lib/prime-ng/tool-dynamic-form-prime.component';

export * from './lib/tool-dynamic-form-ang15.module';

// 2. Интерфейсы (ОБЯЗАТЕЛЬНО, чтобы пользователи могли типизировать fields, form и state)
export * from './lib/interfaces/fieldModel.interface';
export * from './lib/interfaces/groupFieldModel.interface'; // (обратите внимание на опечатку в слове interface в имени файла)
export * from './lib/interfaces/formState.interface';

export * from './lib/directives/number-formatter.directive';

// 3. Константы и перечисления (Enums)
export * from './lib/consts/FieldTypes.enum';
