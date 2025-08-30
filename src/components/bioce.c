#include <stdio.h>
#include <stdlib.h>

int main() {
    char source[100], dest[100];
    FILE *src, *dst;
    char ch;

    printf("Enter source file: ");
    scanf("%s", source);
    printf("Enter destination file: ");
    scanf("%s", dest);

    src = fopen(source, "r");
    if (!src) {
        perror("Source file open error");
        exit(1);
    }

    dst = fopen(dest, "w");
    if (!dst) {
        perror("Destination file open error");
        fclose(src);
        exit(1);
    }

    while ((ch = fgetc(src)) != EOF) {
        fputc(ch, dst);
    }

    printf("File copied successfully.\n");

    fclose(src);
    fclose(dst);
    return 0;