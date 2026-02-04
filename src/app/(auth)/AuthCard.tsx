import { Card, CardHeader, CardContent } from '@heroui/react'

export function AuthCard({
  title,
  subtitle,
  icon,
  children,
}: {
  title: string
  subtitle?: string
  icon?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Card className="relative w-11/12 sm:w-3/4 md:w-2/5 p-6 py-8 rounded-2xl shadow-2xl">
      <CardHeader className="flex flex-col items-center gap-3 text-center">
        {icon && (
          <div className="w-14 h-14 rounded-full flex items-center justify-center shadow-md">
            {icon}
          </div>
        )}

        <h2 className="text-3xl font-bold tracking-tight">
          {title}
        </h2>

        {subtitle && (
          <p className="text-sm opacity-80">
            {subtitle}
          </p>
        )}
      </CardHeader>

      <CardContent className="mt-6">
        {children}
      </CardContent>
    </Card>
  )
}
