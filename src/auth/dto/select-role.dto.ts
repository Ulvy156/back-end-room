import { IsIn, IsOptional, IsStrongPassword } from 'class-validator';
import { UserRole } from 'prisma/generated/enums';

export class SelectRoleDto {
  // Landlord self-assign is blocked — only USER is allowed here.
  // Becoming LANDLORD goes through the admin-approved landlord-request flow.
  @IsOptional()
  @IsIn([UserRole.USER])
  role?: UserRole;

  @IsStrongPassword()
  password: string;
}
