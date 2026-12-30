#include <bits/stdc++.h>
using namespace std;

int main() {
    string film;
    cin >> film;
    map<char, int> left;
    for (char actor : film) left[actor]++;

    map<char, int> inside;
    int scenes = 0, open = 0;
    for (char actor : film) {
        scenes++;
        if (inside[actor]++ == 0) open++;
        if (--left[actor] == 0) open--;
        if (open == 0) {
            cout << scenes << ' ';
            scenes = 0;
        }
    }
    cout << '\n';
}
