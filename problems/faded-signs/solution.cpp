#include <bits/stdc++.h>
using namespace std;

string digits;
long long goal;
int ways = 0;

void walk(size_t start, long long value, long long last) {
    if (start == digits.size()) {
        if (value == goal) ways++;
        return;
    }
    long long number = 0;
    for (size_t end = start; end < digits.size(); end++) {
        number = 10 * number + (digits[end] - '0');
        if (start == 0) {
            walk(end + 1, number, number);
        } else {
            walk(end + 1, value + number, number);
            walk(end + 1, value - number, -number);
            walk(end + 1, value - last + last * number, last * number);
        }
        if (number == 0) break;
    }
}

int main() {
    cin >> digits >> goal;
    walk(0, 0, 0);
    cout << ways << '\n';
}
