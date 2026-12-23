import { Directive, ElementRef, forwardRef, HostListener, Renderer2 } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Directive({
	selector: '[ccNumberFormatter]',
	providers: [
		{
			provide: NG_VALUE_ACCESSOR,
			useExisting: forwardRef(() => NumberFormatterDirective),
			multi: true
		}
	]
})
export class NumberFormatterDirective implements ControlValueAccessor {
	onChange: (value: any) => void = () => {};
	onTouched: () => void = () => {};

	constructor(
		private _renderer: Renderer2,
		private _elementRef: ElementRef
	) {}

	@HostListener('input', [ '$event.target.value' ])
	onInput(value: string) {
		// Очищаем ввод от букв и лишних символов
		let occurrence = 0;
		const cleanValue = value
			.replace(/[^\d,.]/gi, '')
			.replace(/[+-]/gi, '')
			.replace(',', '.')
			.replace(/\./g, (match) => {
				occurrence++;
				return (occurrence === 2) ? '' : match;
			});

		// Обновляем DOM (чтобы пользователь видел очищенный ввод)
		this.writeValue(cleanValue);

		// Отправляем значение в Angular Forms (если пусто или не число - отправляем null)
		const numValue = (cleanValue === '' || isNaN(Number(cleanValue))) ? null : Number(cleanValue);
		this.onChange(numValue);

		// Помечаем поле как touched, чтобы сработала валидация при вводе
		this.onTouched();
	}

	writeValue(value: any): void {
		if (value !== undefined && value !== null) {
			this._renderer.setProperty(this._elementRef.nativeElement, 'value', value);
		} else {
			this._renderer.setProperty(this._elementRef.nativeElement, 'value', '');
		}
	}

	registerOnChange(fn: any): void {
		this.onChange = fn;
	}

	registerOnTouched(fn: any): void {
		this.onTouched = fn;
	}
}
