#include <bits/stdc++.h>
using namespace std;

int play(int from, int to, int goal) {
    int first = from, second = 0, steps = 1;
    while (first != goal && second != goal) {
        if (first == 0 && second == to) return INT_MAX;
        if (first == 0) {
            first = from;
        } else if (second == to) {
            second = 0;
        } else {
            int moved = min(first, to - second);
            first -= moved;
            second += moved;
        }
        steps++;
    }
    return steps;
}

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    if (c > max(a, b) || c % gcd(a, b) != 0) {
        cout << -1 << '\n';
        return 0;
    }
    cout << min(play(a, b, c), play(b, a, c)) << '\n';
}
