#include <bits/stdc++.h>
using namespace std;

int main() {
    long long a, m;
    string pulls;
    cin >> a >> m >> pulls;
    long long result = 1 % m, base = a % m;
    for (int i = int(pulls.size()) - 1; i >= 0; i--) {
        int digit = pulls[i] - '0';
        long long tenth = 1 % m;
        for (int times = 1; times <= 10; times++) {
            tenth = tenth * base % m;
            if (times == digit) result = result * tenth % m;
        }
        base = tenth;
    }
    cout << result << '\n';
}
