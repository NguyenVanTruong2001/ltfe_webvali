import {useEffect, useState} from "react";
import type {KeyboardEvent} from "react";
import {clampQuantity, MAX_QUANTITY, MIN_QUANTITY} from "../../lib/productDetail/options.ts";

interface CartQuantityProps {
    name: string
    quantity: number
    maxStock?: number
    disabled?: boolean
    onChange: (quantity: number) => void
}

function Icon({id}: {id: string}) {
    return (
        <svg className="icon iconSm" aria-hidden="true">
            <use href={`#${id}`} />
        </svg>
    );
}

export default function CartQuantity({
                                         name,
                                         quantity,
                                         maxStock,
                                         disabled = false,
                                         onChange,
                                     }: CartQuantityProps) {
    const [draft, setDraft] = useState(String(quantity));

    const effectiveMax = typeof maxStock === "number" && maxStock >= MIN_QUANTITY
        ? Math.min(MAX_QUANTITY, Math.floor(maxStock))
        : MAX_QUANTITY;

    useEffect(() => {
        setDraft(String(quantity));
    }, [quantity]);

    const commit = () => {
        const parsed = Number.parseInt(draft, 10);
        if (Number.isNaN(parsed)) {
            setDraft(String(quantity));
            return;
        }
        const next = Math.min(effectiveMax, clampQuantity(parsed));
        setDraft(String(next));
        if (next !== quantity) onChange(next);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
            event.preventDefault();
            commit();
        }
    };

    return (
        <div className="cartQty">
            <button
                type="button"
                aria-label={`Giảm số lượng ${name}`}
                disabled={disabled || quantity <= MIN_QUANTITY}
                onClick={() => onChange(Math.max(MIN_QUANTITY, quantity - 1))}
            >
                <Icon id="iMinus" />
            </button>
            <input
                type="number"
                inputMode="numeric"
                min={MIN_QUANTITY}
                max={effectiveMax}
                value={draft}
                disabled={disabled}
                aria-label={`Số lượng ${name}`}
                onChange={(event) => setDraft(event.target.value)}
                onBlur={commit}
                onKeyDown={handleKeyDown}
            />
            <button
                type="button"
                aria-label={`Tăng số lượng ${name}`}
                disabled={disabled || quantity >= effectiveMax}
                onClick={() => onChange(Math.min(effectiveMax, quantity + 1))}
            >
                <Icon id="iPlus" />
            </button>
        </div>
    );
}