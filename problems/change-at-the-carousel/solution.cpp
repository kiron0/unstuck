#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, fives = 0, tens = 0, happy = 0;
    cin >> n;
    for (int note; cin >> note; happy++) {
        if (note == 5) fives++;
        if (note == 10) fives--, tens++;
        if (note == 20) {
            if (tens) fives--, tens--;
            else fives -= 3;
        }
        if (fives < 0) break;
    }
    cout << happy << '\n';
}
