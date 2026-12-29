'use client';

import { ItemId } from '@/shared/domain/book/ids';
import { makeHref } from '@/shared/domain/book/makeHref';
import cn from '@/shared/utils/cn';
import Link from 'next/link';
import { ComponentProps, useState } from 'react';
import { toast } from 'react-toastify';

type BookLinkProps = Omit<ComponentProps<typeof Link>, 'href' | 'prefetch'> & {
  itemId: ItemId;
  adult?: boolean;
};

const BookLink = ({ itemId, adult = false, className, onClick, children, ...rest }: BookLinkProps) => {
  const [intent, setIntent] = useState(false);

  return (
    <Link
      {...rest}
      href={makeHref(itemId)}
      prefetch={intent && !adult ? null : false} // 보이기만 해도 YES24를 호출해서 관심을 보인책만 미리 받음
      onMouseEnter={() => setIntent(true)}
      onTouchStart={() => setIntent(true)}
      onClick={
        adult
          ? (e) => {
              e.preventDefault();
              toast.warning('청소년 이용불가 도서예요.', { toastId: 'adult-book' });
            }
          : onClick
      }
      aria-disabled={adult || undefined}
      className={cn(
        className,
        'aria-disabled:cursor-not-allowed aria-disabled:opacity-60 aria-disabled:grayscale-[30%]'
      )}
    >
      {children}
    </Link>
  );
};
export default BookLink;
